import { useState } from "react"

function Left(){
  return(
    <div>page1111</div>
  )
}


function Content(){
  return(
    <div>page2222</div>
  )
}

function Right(){
  return(
    <div>page33333</div>
  )
}



export default function App() {
  const[page,setPage]=useState('/page1')

  const routePush = (p: string) => {
    setPage(p)
    window.location.pathname = p
  }

  return (
    <>
      <div style={{
          display:"flex",
          flexDirection:"column",
          width:"100%",
          height:"100vh",
          }}>
        <div style={{
          flex: "0 0 64px",
        }}>标题
        <button onClick={()=>{routePush('/page1')}}>buuton1</button>
        <button onClick={()=>{routePush('/page2')}}>buuton2</button>
        <button onClick={()=>{routePush('/page3')}}>buuton3</button>
        </div>
        <div style={{
          flex:"auto"
        }}>
          
        {page ==='/page1' && <Left /> }
        {page === '/page2' && <Content/> }
        {page ==='/page3' && <Right/> }
        </div>
      </div>
    </>
  )
}


