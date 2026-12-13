import { DottedText } from './Ui/dotted-text'

const Welcome = () => {
  return (
    <div className='flex min-h-screen items-center justify-center relative'>
      <div className='h-[50%] p-1 border border-border absolute bottom-0 left-[50%]'></div>
      <div className='p-2 border border-border bg-background z-50'>
        <div className='p-4 border border-border flex items-center justify-center flex-col space-y-4'>
          <DottedText text='WELCOME TO' dotSize={2} dotGap={1} />
          <h1 className='font-bold text-2xl tracking-wider'>To</h1>
          <DottedText text='MY PORTFOLIO' dotSize={2} dotGap={1} />
        </div>
      </div>
    </div>
  )
}

export default Welcome