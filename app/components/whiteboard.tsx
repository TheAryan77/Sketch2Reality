"use client"
import { Tldraw } from "@tldraw/tldraw"
import "@tldraw/tldraw/tldraw.css"

const Whiteboard = ({onMount}:any) => {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
        <Tldraw onMount={onMount}/>
    </div>
  )

}

export default Whiteboard