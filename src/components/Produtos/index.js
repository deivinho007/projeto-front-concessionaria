import estilos from './Produtos.module.css';

export default function Produtos() {
    return (
        <section id='produtos' className={estilos.produtos}>
            <div className={estilos.titulos}>
                <h2>Produtos</h2>

                <p>loremmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm</p>
                <p>loremmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm</p>

                <div className={estilos.carro_img}>
                    <div className={estilos.card_carros}>
                        <span className={estilos.selo}>Mais vendidos</span>
                        <h3>Hyundai Creta</h3>
                        <picture>
                            <img src='./creta.png' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$120.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>


                     <div className={estilos.card_carros}>
                        <span className={estilos.seloNovo}>Novo</span>
                        <h3>Hyundai HB20</h3>
                        <picture>
                            <img src='./hb20.png' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$80.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>

                    <div className={estilos.card_carros}>
                        <h3>Volsvawegm Polo</h3>
                        <picture>
                            <img src='./polo.png' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$70.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>

                     <div className={estilos.card_carros}>
                        <h3>Chevolet Traker</h3>
                        <picture>
                            <img src='./traker.png  ' alt='carro' />
                        </picture>
                        <p className={estilos.preco}>R$150.000</p>
                        <button className={estilos.botao}>Comprar agora</button>
                    </div>
                </div> 
            </div>
        </section>
    )
}