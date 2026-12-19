import { MotionConfig } from 'motion/react'
import { LoaderProvider } from './components/Loader'
import { Tela } from './tela/Tela'

export function App() {
  return (
    <MotionConfig reducedMotion="never">
      <LoaderProvider assets={['assets/logo.webp', 'assets/atividade.webp']}>
        <Tela />
      </LoaderProvider>
    </MotionConfig>
  )
}
