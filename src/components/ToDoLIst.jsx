import { useState } from "react";
import './ToDoList.css';

function ToDoList() {

    const [lista, setLista] = useState([
        { testo: "Fare la spesa", completato: true },
        { testo: "Preparare la valigia", completato: false }
    ]);


    const [nuovoTesto, setNuovoTesto] = useState("");


    function aggiungiAttivita(e) {
        e.preventDefault();

        const nuovaLista = {
            testo: nuovoTesto,
            completato: false
        };

        setLista([...lista, nuovaLista]);

        setNuovoTesto("");


    }

    function cambiaStato(index) {

        const listaAggiornata = lista.map((item, idx) => {
            if (idx === index) {
                return { ...item, completato: !item.completato };
            }
            return item;
        });
        setLista(listaAggiornata);
    }

    function eliminaAttivita(index) {
        const listaFiltrata = lista.filter((item, idx) => idx !== index);
        setLista(listaFiltrata);
    }



    return (

        <>
            <div className="container py-5" style={{ maxWidth: '550px' }}>
                <div className="card bg-dark border-secondary shadow">

                    <div className="card-header sfondo-viola text-white d-flex justify-content-between align-items-center py-3">
                        <h4 className="mb-0">📝 La mia To-Do List</h4>
                        <span className="badge bg-dark">

                        </span>

                    </div>

                    <div className="card-body p-4">

                        <form onSubmit={aggiungiAttivita}

                            className="input-group mb-4">

                            <input
                                type="text"
                                className="form-control bg-body-tertiary text-light border-secondary input-viola"
                                placeholder="Aggiungi una nuova attività..."

                                value={nuovoTesto}
                                onChange={(e) => setNuovoTesto(e.target.value)}
                            />
                            <button type="submit" className="btn bottone-viola fw-bold">
                                Aggiungi
                            </button>
                        </form>

                        <ul className="list-group">

                            {lista.map((item, index) => (
                                <li key={index}
                                    className="list-group-item bg-dark text-light border-secondary d-flex justify-content-between align-items-center">

                                    <span
                                        onClick={() => cambiaStato(index)}
                                        className={`cliccabile ${item.completato ? 'text-decoration-line-through text-secondary' : ''
                                            }`}
                                    >

                                        {item.completato ? '✅ ' : '⬜ '}
                                        {item.testo}


                                    </span>

                                    <button
                                        onClick={() => eliminaAttivita(index)}
                                        className="btn btn-sm btn-outline-danger"
                                    >
                                        Elimina
                                    </button>

                                </li>
                            ))}

                        </ul>

                    </div>
                </div>
            </div>
        </>
    )
}

export default ToDoList;