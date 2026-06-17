import { useState } from 'react'

//creamos un componente
const app = () => {
    /* variables*/
    const [peso, setPeso] = useState("");
    const [estatura, setEstatura] = useState("");
    const [edad, setEdad] = useState("");
    const [actividad , setActividad] = useState("");
    const [resultado, setResultado] = useState(null);
    const [estado, setEstado] = useState("");

    /* Funciones */
    
    const calcular = (e) => {
        e.preventDefault();

        if (!peso || !estatura || !edad || !actividad){ 
            alert ("porfavor ingrese los campos")
            return;
        }

        const calorias = (10 * peso) + (6.25 * estatura) - (5 * edad) + (500 * actividad)

        let clasificacion;
        if (calorias > 2500) clasificacion = "Consumo calórico elevado";
        else if (calorias < 2500) clasificacion = "Ingesta moderada";
        else if (calorias < 2000) clasificacion = "Ingesta baja o controlada"; 
        else clasificacion = "cosumo elevadisimo"

        setResultado(calorias.toFixed(2)) /* 2 decimales */
        setEstado(clasificacion)

    }

    const limpiar = () => {
        setPeso("");
        setEstatura("");
        setEdad("");
        setActividad("");
        setResultado(null);
        setEstado("");
    }

    const obtenerColor = () => {
        if (estado === "Consumo calórico elevado") return "danger"
        if (estado === "Ingesta moderada") return "warning"
        if (estado === "Ingesta baja o controlada") return "secondary"
        return "secondary"
    }


  return(
        <div className="container my-5" >
            <div className="row justify-content-center"> 
                <div className="col-md-6">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h3 className="mb-0">Calculadora de Calorías Diarias</h3>
                        </div>

                        <div className="card-body">
                            <form onSubmit={calcular}>
                                {/*imput peso */}
                                <div className="mb-3">
                                    <label className="form-label">peso actual(kg): </label>
                                    <input className="form-control"
                                    type ="number"
                                    step="1"
                                    value={peso}
                                    onChange={(e) => setPeso (e.target.value)}
                                    />
                                </div>
                                {/*imput estatura */}
                                <div className="mb-3">
                                    <label className="form-label">Estatura (cm): </label>
                                    <input className="form-control"
                                    type ="number"
                                    step="1"
                                    value={estatura}
                                    onChange={(e) => setEstatura (e.target.value)}
                                    />
                                </div>
                                {/*imput Edad */}
                                <div className="mb-3">
                                    <label className="form-label">Edad: </label>
                                    <input className="form-control"
                                    type ="number"
                                    step="1"
                                    value={edad}
                                    onChange={(e) => setEdad (e.target.value)}
                                    />
                                </div>
                                {/*imput Factor de actividad */}
                                <div className="mb-3">
                                    <label className="form-label">Factor de actividad(ej: 1.2 a 1.9): </label>
                                    <input className="form-control"
                                    type ="number"
                                    step="0.1"
                                    value={actividad}
                                    onChange={(e) => setActividad (e.target.value)}
                                    />
                                </div>
                                

                                {/* Botones */}
                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-primary">
                                        Calcular
                                    </button>
                                    <button type="button" className="btn btn-secundary" onClick={limpiar}>
                                        Limpiar
                                    </button>
                                </div>
                            </form>

                            {resultado && (
                                <div className= {`alert alert-${obtenerColor()} my-4`}>
                                    <h5>Resultado</h5>
                                    <p>
                                        <strong>Peso: </strong> {peso}
                                    </p>

                                    <p>
                                        <strong>Edad: </strong> {edad}
                                    </p>

                                    <p>
                                        <strong>Calorias diarias: </strong> {resultado}
                                    </p>

                                    <p>
                                        <strong>Estado: </strong> {estado}
                                    </p>
                                </div>
                            )}


                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default app