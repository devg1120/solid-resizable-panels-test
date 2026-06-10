import { createSignal } from 'solid-js'
//import './App.css'
import { PanelGroup, Panel, ResizeHandle } from "solid-resizable-panels";
// Don't forget to import styles!
import "solid-resizable-panels/styles.css";

function App() {
  const [count, setCount] = createSignal(0)

  return (
    <>
    <div style={{width:"500px", height:"600px"}}>
        <PanelGroup direction="row">
            <Panel id="1">Panel 1<br/><br/></Panel>
            <ResizeHandle />
            <Panel id="2">Panel 2</Panel>
            <ResizeHandle />
            <Panel id="3">Panel 3</Panel>
        </PanelGroup>
    </div>
    </>
  )
}

export default App
