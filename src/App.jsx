import { useState } from 'react'

export default function App() {
  const [nome, setNome] = useState('')
  const [dataNascimento, setDataNascimento] = useState('')
  const [sexo, setSexo] = useState('')
  const [mensagem, setMensagem] = useState('')

  const calcularIdade = (data) => {
    const hoje = new Date()
    const nascimento = new Date(data)
    let idade = hoje.getFullYear() - nascimento.getFullYear()
    const m = hoje.getMonth() - nascimento.getMonth()
    if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--
    }
    return idade
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const idade = calcularIdade(dataNascimento)
    if (idade >= 18) {
      setMensagem(`✅ Cadastro realizado com sucesso!`)
    } else {
      setMensagem(`🚫 Você precisa ter mais de 18 anos.`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Cadastro</h2>

        <div>
          <label className="block mb-1 font-medium">Nome Completo</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Data de Nascimento</label>
          <input
            type="date"
            value={dataNascimento}
            onChange={(e) => setDataNascimento(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Sexo</label>
          <select
            value={sexo}
            onChange={(e) => setSexo(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Selecione</option>
            <option value="homem">Homem</option>
            <option value="mulher">Mulher</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Cadastrar
        </button>

        {mensagem && (
          <div className="mt-3 text-center text-sm text-gray-800">{mensagem}</div>
        )}
      </form>
    </div>
  )

}
