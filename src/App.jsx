import "./index.css"
import DataInput from "./components/DataInput.jsx"
import { Zap } from "lucide-react"
import { useState } from "react"

function App() {
  const [pai, setPai] = useState("")
  const [map, setMap] = useState("")
  const [resultado, setResultado] = useState("")
  const [nota, setNota] = useState(0)

  function handleCalcularNota(e, pai, map) {
    e.preventDefault()
    const mapConvertido = parseFloat(map.replace(",", "."))
    const paiConvertido = parseFloat(pai.replace(",", "."))

    console.log(paiConvertido)
    console.log(mapConvertido)

    if (isNaN(paiConvertido) || isNaN(mapConvertido)) {
      setNota(null)
      return setResultado("Valores inválidos")
    }

    const calculo = (6 - mapConvertido * 0.3 - paiConvertido * 0.3) / 0.4
    setResultado("")
    return setNota(calculo.toFixed(2))
  }

  return (
    <div className="w-full min-h-screen flex justify-center font-inter flex-col items-center px-4 py-8">
      <header className="text-center max-w-xl">
        <div className="inline-flex text-blue-600 font-medium gap-2 items-center justify-center bg-blue-200 py-1.5 px-4 rounded-full text-xs sm:text-sm mb-4">
          <Zap size={18} />
          <span>Descubra de forma rápida!</span>
        </div>

        <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight whitespace-normal md:whitespace-nowrap">
          Calculadora de <span className="text-blue-600">Nota</span>
        </h1>

        <p className="text-gray-500 mt-3 text-sm sm:text-base md:text-lg">
          Calcule o quanto você precisa tirar na prova final da Impacta!
        </p>
      </header>

      <form
        onSubmit={(e) => handleCalcularNota(e, map, pai)}
        className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-end mt-8 w-full max-w-2xl"
      >
        <div className="flex-1">
          <DataInput
            label="MAP"
            placeholder="Ex.: 7"
            onChange={(e) => setMap(e.target.value)}
            value={map}
          />
        </div>

        <div className="flex-1">
          <DataInput
            label="PAI"
            placeholder="Ex.: 10"
            onChange={(e) => setPai(e.target.value)}
            value={pai}
          />
        </div>

        <button className="bg-blue-600 rounded-xl w-full sm:w-auto sm:flex-1 h-14 font-bold text-white cursor-pointer hover:bg-blue-700 transition">
          Calcular
        </button>
      </form>
      {resultado === "Valores inválidos" && (
        <p className="text-red-500 mt-6 text-center text-sm sm:text-base w-full max-w-lg font-semibold">
          Valores inválidos — preencha os números corretamente.
        </p>
      )}

      {resultado === "" && nota !== 0 && (
        <p className="text-gray-700 mt-6 text-center text-sm sm:text-base w-full max-w-lg">
          Você precisa tirar{" "}
          <span className="font-bold text-blue-600">{nota}</span> para ficar com
          média 6.
        </p>
      )}

      <p className="text-gray-700 text-center text-sm sm:text-base w-full max-w-lg mx-auto fixed bottom-4 left-1/2 -translate-x-1/2">
        Desenolvivo por Gabriel Macedo com ❤️ e 🤬.
      </p>
    </div>
  )
}

export default App
