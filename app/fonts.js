import localFont from 'next/font/local'

export const agrandir = localFont({
  src: [
    {
      path: '../public/fonts/Agrandir-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Agrandir-TextBold.otf',
      weight: '600',
      style: 'normal',
    },
  ],
  display: 'swap',
})
