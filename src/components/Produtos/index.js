import estilos from './Produtos.module.css';

export default function Produtos() {
    return (
        <section id='produtos' className={estilos.produtos}>
            <div className={estilos.titulo}>
                <h2>Produtos</h2>

                <p>loremmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm</p>
                <p>loremmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm</p>

                <div className={estilos.carro_img}>
                    <div className={estilos.card_carros}>
                        <span className={estilos.selo}>Mais vendidos</span>
                        <h3>carro</h3>
                        <picture>
                            <img src='./banner.png' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$40.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>


                     <div className={estilos.card_carros}>
                        <span className={estilos.seloNovo}>Novo</span>
                        <h3>carro</h3>
                        <picture>
                            <img src='./banner.png' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$40.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>

                    <div className={estilos.card_carros}>
                        <h3>carro</h3>
                        <picture>
                            <img src='./banner.png' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$40.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>

                     <div className={estilos.card_carros}>
                        <h3>carro</h3>
                        <picture>
                            <img src='./banner.png' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$40.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>
                </div> 
            </div>
        </section>
    )
}