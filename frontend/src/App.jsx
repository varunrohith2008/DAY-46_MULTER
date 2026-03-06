import react from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'

const App = ()=>{

const [name,setName]=useState("")
const[fileName,setFileName]=useState(null)
const[userdata,setUserData]=useState([])

const handleclick = async(e)=>{
  e.preventdefault()
  try {
    const fromDatas = new FormData()
    fromDatas.append("name",name)
    fromDatas.append("image",fileName)

    const adding = await axios.post("http://localhost:5000/api/crud/uploaddata",fromDatas,{
      headers:{
        "content-Type":"multipart/form-data"
      }
    })
    alert(adding.data.msg)
    fetchdatas()
  } 
  catch (error) {
    console.log(error.response.data.msg);
      
  }
}

const fetchdatas = async()=>{
  const get = await axios.get("http://localhost:5000/api/crud/getdataforimage")
  console.log(get);
  setUserData(get.data.datasend)
  
}

useEffect(()=>{
(async()=>{
  fetchdatas()
})()
},[])

return(
  <>
  <div>
    <form>
      <input type='text' name='name' placeholder='Enter Name' onChange={(e)=>setName(e.target.value)}/>
      <input type='file' onChange={(e)=>setFileName(e.target.files[0])}/>
      <button onClick={handleclick}>Add</button>
    </form>
  </div>

  {userdata.map((e)=>(
    <div key={e_.id}>

      <h1>{e.name}</h1>
      <img src={`http://localhost:5000/${e.image}`}width={200} alt=''/>
    </div>
  ))}
  
  </>
)


}
export default App;