import estilos from "./Banner.module.css";

export default  function Banner(){
    return(
        <section className={estilos.secao_banner}>
            <div className={estilos.texto}>
                <h2>Cada Carro</h2>
                   <h1> um novo sonho</h1>
            </div>
        </section>
    )
}