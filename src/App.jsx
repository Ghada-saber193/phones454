import { useState } from "react"
export default function App() {
const[addPhones,setAddPhones] = useState([
  {name:'iphone x', price: 4000 , qty : 3},
  {name:'iphone 10', price: 500 , qty : 2},
  {name:'iphone 11', price: 700 , qty : 4},
  {name:'iphone 14', price: 800 , qty : 3},
])

let removePhones = (index)=>{
  let copy =[...addPhones]
   copy.splice (index , 1)
   setAddPhones(copy)
}
  return (
    <div className=' w-full h-dvh flex flex-col gap-6 p-6' >
      <button className="btn btn-active  ">add</button>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>name</th>
            <th>price</th>
            <th>qty</th>
            <th>total</th>
          </tr>
        </thead>
        <tbody>
            { addPhones.map( (el,index)=>{
              return <tr key={index}>
                <td>{index[0+1]}</td>
                <td>{el.name}</td>
                <td>{el.price}</td>
                <td>{el.qty}</td>
                <td>{el.price*el.qty}</td>
                <td>
                  <div>
                    <button className="btn btn-primary">edit</button>
                    <button className="btn btn-error" onClick={()=>{removePhones(index)}}>remove</button>
                  </div>
                </td>
              </tr>
            } )}
        </tbody>
      </table>
    </div> 
  )

};

