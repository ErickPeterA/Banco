import './App.css'
import { useEffect, useState } from "react"

import { useForm } from "react-hook-form"

function App() {
  const { register, handleSubmit, reset, setFocus } = useForm()
  const [imagem, setImagem] = useState("")
  const [mensa, setMensa] = useState(null)

  function verificarEmprestimo(data) {
    const nome = data.nome
    const divida = data.divida
    const salario = Number(data.salario)
    const cliente = data.cliente
    const casa = data.casa
    const carro = data.carro

    if (divida == "sim" && cliente == "ate5" && !casa && !carro) {
      setMensa(<div className='negado'>
        <h2>Ops... {nome}!</h2>
        <h2>Empréstimo Não Autorizado</h2>
        <h2>Converse com o seu gerente</h2>
      </div>)
      setImagem("negado.png")
    } else if (divida == "nao" && cliente == "acima10" && casa && carro) {
      const emprestimo = salario * 6
      setMensa(<div className='ok'>
        <h2>Parabéns, {nome}!</h2>
        <h2>Empréstimo Pré-Aprovado de R$ {emprestimo.toLocaleString("pt-br", { minimumFractionDigits: 2 })}</h2>
        <h2>Para Pagto em 12x de R$ {(emprestimo / 12).toLocaleString("pt-br", { minimumFractionDigits: 2 })}</h2>
      </div>)
      setImagem("ok.png")
    } else {
      const emprestimo = salario * 3
      setMensa(<div className='conversa'>
        <h2>Estimado(a): {nome}!</h2>
        <h2>Venha conversar com o seu gerente</h2>
        <h2>Empréstimo Possível de R$ {emprestimo.toLocaleString("pt-br", { minimumFractionDigits: 2 })}</h2>
      </div>)
      setImagem("conversa.png")
    }
  }

  function limparForm() {
    setMensa(null)
    setImagem("")
    setFocus("nome")
    reset({
      nome: "",
      divida: null,
      salario: "",
      cliente: null,
      casa: false,
      carro: false
    })
  }

  useEffect(() => {
    setFocus("nome")
  }, [])

  return (
    <>
      <div className="container">
        <img src="./logo.png" alt="App Banco" className='logo' />
        <div className='titulos'>
          <h1>Banco Avenida</h1>
          <hr />
          <h2>App Controle de Empréstimos</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit(verificarEmprestimo)}
        onReset={limparForm}>
        <p>
          <label htmlFor="nome">Nome do Cliente:</label>
          <input type="text" id="nome" required {...register("nome")} />
        </p>
        <p>
          <label htmlFor="divida">Possui Dívida Ativa:</label>
          <input type="radio" id="divida" value="sim" {...register("divida")} required /> Sim
          <input type="radio" value="nao" {...register("divida")} required /> Não
        </p>
        <p>
          <label htmlFor="salario">Salário R$:</label>
          <input type="number" id="salario" required {...register("salario")} />
        </p>
        <p>
          <label htmlFor="cliente">Cliente do Banco:</label>
          <select id="cliente" {...register("cliente")} required>
            <option value="">--Selecione</option>
            <option value="ate5">Menos de 5 anos</option>
            <option value="entre5e10">Entre 5 e 10 anos</option>
            <option value="acima10">Acima de 10 anos</option>
          </select>
        </p>
        <p>
          <label htmlFor="bens">Bens em seu Nome:</label>
          <input type="checkbox" id="bens" {...register("casa")} /> Casa/Apto &nbsp;&nbsp;
          <input type="checkbox" {...register("carro")} /> Carro
        </p>
        <input type="submit" value="Verificar Empréstimo" className='btn' />
        <input type="reset" value="Limpar Dados" className='btn reset' />
      </form>
      {imagem &&
        <div className='container'>
          <img src={imagem} alt="Símbolo" className='img-resposta' />
          {mensa}
        </div>
      }
    </>
  )
}

export default App
