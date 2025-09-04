import estilos from "./Banner.module.css";

export default  function Banner(){
    return(
        <section className={estilos.secao_banner}>
            <div className={estilos.texto}>
                <h2>Novos Caminhos</h2>
                   <h1> Novas Conquistas</h1>
            </div>
        </section>
    )
}