// The three project photos ALG uploaded to their own website (October 2024).
// Captions only describe what can be seen in each picture.
import livingDark from '../assets/photos/living-dining-dark.jpg';
import livingLight from '../assets/photos/living-dining-light.jpg';
import kitchen from '../assets/photos/kitchen-breakfast-bar.jpg';

export const photos = {
  livingDark: {
    src: livingDark,
    alt: 'Open-plan living and dining room with a recessed lit ceiling, dark timber wall panelling and dark wood floor',
    title: 'Living and dining space',
    detail: 'Recessed ceiling with concealed lighting, full-height timber panelling',
  },
  livingLight: {
    src: livingLight,
    alt: 'Bright living room with cream panelled walls, framed mirrors, a coffered ceiling and a glazed partition to the kitchen',
    title: 'Panelled living room',
    detail: 'Wall mouldings, framed mirrors and a glazed partition to the kitchen',
  },
  kitchen: {
    src: kitchen,
    alt: 'Galley kitchen with a rounded marble breakfast bar, three glass pendant lights and white stools',
    title: 'Kitchen and breakfast bar',
    detail: 'Rounded stone worktop, pendant lights and a lit ceiling recess',
  },
} as const;
