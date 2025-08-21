import estilos from './Topo.module.css'

export default function Topo() {
    return(
        <header>
            <div className={estilos.topo}>
                <picture>
                <img src="./logoo.png" alt="Logo da Concessionária"></img>
                </picture>

                <nav>
                        <a href="#produtos">Carros</a>
                        <a href="/sobre">Sobre</a>
                        <a href="/contato">Contato</a>
                </nav>
            </div>
        </header>
    )
}