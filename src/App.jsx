import { set, useForm } from 'react-hook-form' // Importa o hook useForm do react-hook-form para controlar formulários
import './App.css' // Importa o CSS do componente
import { useState } from 'react' // Importa o hook useState do React para criar estados

function App() {
  const { register, handleSubmit } = useForm() // Inicializa o useForm e extrai as funções register e handleSubmit
  // Estados para armazenar a soma, média, recado e status do aluno
  const [soma, setSoma] = useState('') // Estado para armazenar a soma das notas
  const [media, setMedia] = useState('') // Estado para armazenar a média das notas
  const [recado, setRecado] = useState('') // Estado para armazenar a mensagem ao aluno
  const [status, setStatus] = useState('') // Estado para armazenar o status (Aprovado/Recuperação/Reprovado)
  const [corStatus, setCorStatus] = useState('black') // Cor padrão do status la em baixo salva a cor


  function calcularMedia(data) { // Função que calcula a média, recebe os dados do formulário
    const nome = data.nome // Pega o nome do aluno do objeto data
    const nota1 = Number(data.nota1) // Converte a nota1 de string para número
    const nota2 = Number(data.nota2) // Converte a nota2 de string para número
    const s = nota2 + nota1 // Calcula a soma das notas
    const m = s / 2 // Calcula a média
    setSoma(s) // Atualiza o estado da soma
    setMedia(m) // Atualiza o estado da média
    if (m >= 6) { // Estrutura condicional para definir status e recado
      setStatus('Aprovado') 
      setRecado('Parabéns, você foi aprovado!')
      setCorStatus('green') // envia a cor correspondente para a gaveta em cima que a salva
    } else if (m >= 4 && m < 6) {
      setStatus('Recuperação')
      setRecado(`${nome} está de recuperação, estude mais!`)
      setCorStatus('orange')
    } else {
      setStatus(`Reprovado`)
      setRecado(`Infelizmente você ${nome} foi reprovado, tente novamente!`)
      setCorStatus('red')
    }


  }

  return (
    <>
      <div className='Main'>
        <img src="escola.jpg" alt="" />
        <h1>Escola Feliz</h1>
        <p>Seu doce lar é aqui</p>
      </div>
      <hr />
      <div className='Formulario'>
        <h2>Histórico de notas.</h2>
        <form onSubmit={handleSubmit(calcularMedia)}> {/* Ao enviar, chama calcularMedia com os dados do formulário */}
            {/* Input do nome */}
          <p>
            <label htmlFor="Nome">Nome do aluno</label>
            <input type="text" id="nome" {...register('nome')} required /> {/* Register conecta o input ao react-hook-form */}
          </p>
          <p>
            <label htmlFor="nota1">Nota 1</label>
            <input type="number" id="nota1" {...register('nota1')} required />
          </p>
          <p>
            <label htmlFor="nota2">Nota 2</label>
            <input type="number" id="nota2" {...register('nota2')} required />
          </p>
          <p>
            <button type="submit">Calcular Média</button> 
          </p>
          <h1 style={{ color: corStatus}}>{status}</h1> {/*Exibe o status com a cor correspondente// */}
          <h2 style={{ color: corStatus}}>{recado}</h2>
          <h2>Média é: {media}</h2>
          <h2>Soma das notas: {soma}</h2>
        </form>
      </div>
    </>
  )
}

export default App
