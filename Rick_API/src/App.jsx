import { api } from './Api/api'
import s from'./App.module.css'
import { useEffect, useState } from 'react'
import logo from '/logo.png'
import { Card } from './components/card'

function App() {
  const [data, setData] = useState([])
  const [searchPage, setSearchPage] = useState(1)
  const [searchName, setSearchName] = useState("")
  const [erro, setErro] = useState(false)
// javaScript

  useEffect(() => {
      setErro(false)
    api.get(`/character/?page=${searchPage}&name=${searchName}`).then((res)=>{//(try)
      setData(res.data.results)
      console.log(res.data.results)
    }).catch((er) => {
      setErro(true)
      console.error("NÃO FOI POSSÍVEL ACESSAR A API", er)
    })
    
  }, [searchPage, searchName])//filtro é o ultimo[]

  return (
    <main>
      <img className={s.logo} src={logo} alt='logo RM'/>
      <div>
        <input type="text" value={searchPage} onChange={(e) => setSearchPage(e.target.value)} placeholder='1/48'/>
        <input type="text" value={searchName} onChange={(e) => setSearchName(e.target.value)} placeholder='Digite um Nome'/>

      </div>
      {erro 
      ?
        <h4 style ={{color: "red", backgroundColor: "black"}}>Não foi possível encontrar</h4>:
      <div className={s.wrapCards}>

        {data.map((item, index) =>{
          return(
            <div key={index}>
            <Card image={item.image} name={item.name} status={item.status} gender={item.gender} species={item.species}/>
            </div>
          )
        })}
      </div>}
    </main>
  )
}

export default App
