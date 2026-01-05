import React from 'react'

const Controls = ({onFix}:{onFix :() => void}) => {
  return (
    <div className='absolute bottom-5 right-1/10 -translate-x-1/2 z-50'>
        <button onClick={onFix}
                className="px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-800 transition-colors"
>
            Fix Drawing
        </button>
    </div>
  )
}

export default Controls