function Count(props){
  return(
      <div className="count">
  <h1>{props.count}</h1>
  </div >
  )
}
function App(){
  const [num,func]=React.useState(0)
  function incr(){
    func((prevCount)=>prevCount+1)
  }
  function decr(){
    func((prevCount)=>prevCount-1)
  }
  return(
    <div className="container">
      <h1>Counter</h1>
    <Count count={num}/>
  <div className="icons">
  <button onClick={incr} >+</button>
  <button onClick={decr}>-</button>
  </div>
  </div>
  )
}

ReactDOM.render(<App />,document.getElementById("root"));