// Reads a video and saves its frames as PNGs with the character cut out (the Mac's own
// subject cut-out, as in lift.swift), at a steady frame rate. Used by process.mjs for
// motion clips; compiled on first use. Nothing leaves the machine.
//
//   frames <in.mp4|mov> <out-folder> <fps>
//
// Writes 00000.png, 00001.png, ... and prints how many.

import AVFoundation
import CoreImage
import Foundation
import Vision

func fail(_ message: String) -> Never {
  FileHandle.standardError.write("\(message)\n".data(using: .utf8)!)
  exit(1)
}

let args = CommandLine.arguments
guard args.count == 4, let fps = Double(args[3]), fps > 0 else { fail("usage: frames <in> <out-folder> <fps>") }
let input = URL(fileURLWithPath: args[1])
let folder = URL(fileURLWithPath: args[2], isDirectory: true)
try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)

let asset = AVURLAsset(url: input)
let duration: CMTime
do { duration = try await asset.load(.duration) } catch { fail("cannot read \(input.path): \(error.localizedDescription)") }
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true
generator.requestedTimeToleranceBefore = .zero
generator.requestedTimeToleranceAfter = .zero

let context = CIContext()
let srgb = CGColorSpace(name: CGColorSpace.sRGB)!
let seconds = CMTimeGetSeconds(duration)
// Stop just short of the end, where some videos have no frame.
let count = max(1, Int((seconds - 0.5 / fps) * fps) + 1)

for index in 0..<count {
  let time = CMTime(seconds: Double(index) / fps, preferredTimescale: 6000)
  let frame: CGImage
  do { frame = try await generator.image(at: time).image } catch { fail("cannot read frame \(index): \(error.localizedDescription)") }
  let image = CIImage(cgImage: frame)
  let handler = VNImageRequestHandler(ciImage: image)
  let request = VNGenerateForegroundInstanceMaskRequest()
  var lifted = image
  do {
    try handler.perform([request])
    if let result = request.results?.first, !result.allInstances.isEmpty {
      let buffer = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: false)
      lifted = CIImage(cvPixelBuffer: buffer)
    } else {
      // Nothing found in this frame: keep it clear rather than show the background.
      lifted = CIImage(color: .clear).cropped(to: image.extent)
    }
  } catch { fail("cut-out failed on frame \(index): \(error.localizedDescription)") }
  let out = folder.appendingPathComponent(String(format: "%05d.png", index))
  do { try context.writePNGRepresentation(of: lifted, to: out, format: .RGBA8, colorSpace: srgb) } catch { fail("cannot save frame \(index)") }
}
print(count)
