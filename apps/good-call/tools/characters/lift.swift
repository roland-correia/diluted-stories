// Lifts the character out of its background with the Mac's own subject cut-out (the
// Vision framework, the same as "Remove Background" in Finder), and saves it as a PNG
// with transparency. Used by process.mjs, which compiles it on first use.
//
//   lift <in.png|jpg|webp> <out.png>
//
// Needs macOS 14 or later. Nothing leaves the machine.

import CoreImage
import Foundation
import Vision

let args = CommandLine.arguments
guard args.count == 3 else {
  FileHandle.standardError.write("usage: lift <in> <out.png>\n".data(using: .utf8)!)
  exit(2)
}
let input = URL(fileURLWithPath: args[1])
let output = URL(fileURLWithPath: args[2])

guard let image = CIImage(contentsOf: input, options: [.applyOrientationProperty: true]) else {
  FileHandle.standardError.write("cannot read \(input.path)\n".data(using: .utf8)!)
  exit(1)
}

do {
  let handler = VNImageRequestHandler(ciImage: image)
  let request = VNGenerateForegroundInstanceMaskRequest()
  try handler.perform([request])
  guard let result = request.results?.first, !result.allInstances.isEmpty else {
    FileHandle.standardError.write("no character found in \(input.path)\n".data(using: .utf8)!)
    exit(3)
  }
  let buffer = try result.generateMaskedImage(
    ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: false)
  let lifted = CIImage(cvPixelBuffer: buffer)
  try CIContext().writePNGRepresentation(
    of: lifted, to: output, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
} catch {
  FileHandle.standardError.write("\(error.localizedDescription)\n".data(using: .utf8)!)
  exit(1)
}
