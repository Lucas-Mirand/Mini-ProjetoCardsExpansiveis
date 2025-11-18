const produtos = [

    {
        imagem: "https://images.philips.com/is/image/philipsconsumer/82297dea811e471aa356b16f00253629?$pnglarge$&wid=960",
        nome: "Led smart TV",
        preco: "R$ 2200",
        descricao: "Uma Smart TV de 4K, ideal para filmes e jogos. Possui controle de voz e aplicativos integrados."
    },
    {
        imagem: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR0EfSbJvcI42l6m-qiGBbvahWsGYCRt8f0t2f27UjWepQ58ldOWxtU6EXNGt5GmJ-ajS5hHBeN3jqTIkLropBKOqmrieQ4QOxVb9nYYEMZ16JidtHO6-g8mIw5Vd8pI5_5iQ&usqp=CAc",
        nome: "Iphone 15",
        preco: "R$ 4400",
        descricao: "O smartphone mais recente da Apple. Câmera de alta resolução e processador ultrarrápido."
    },
    {
        imagem: "https://m.media-amazon.com/images/I/51QKZfyi-dL.jpg",
        nome: "Playstation 5",
        preco: "R$ 4000",
        descricao: "Console de última geração com carregamento ultrarrápido e gráficos incríveis em 4K."
    },
    {
        imagem: "https://fastshopbr.vtexassets.com/arquivos/ids/439902/17258956032421.jpg?v=638926368665930000",
        nome: "Geladeira",
        preco: "R$ 3000",
        descricao: "Geladeira duplex com freezer na parte de baixo, sistema Frost Free e grande capacidade interna."
    },
    {
        imagem: "https://io.convertiez.com.br/m/lojasedmil/shop/products/images/1643/medium/micro-ondas-philco-pmo28s-25-litros-prata_13273.jpg",
        nome: "Microondas",
        preco: "R$ 900",
        descricao: "Micro-ondas de 25 litros, com painel digital e diversas funções pré-programadas."
    }
]

// Importa o hook useState para gerenciar o estado
const { useState } = React; 

function CataoProduto(props) {
    // Cria um estado 'expandido' inicializado como falso
    const [expandido, setExpandido] = useState(false);

    // Função para alternar o estado 'expandido'
    const toggleExpandido = () => {
        setExpandido(!expandido);
    };

    return (
        // Adiciona a classe 'expandido' se o estado for true e o manipulador de clique
        <div 
            className={`card-produto ${expandido ? 'expandido' : ''}`}
            onClick={toggleExpandido} 
        >
            <img className="produto-imagem" src={props.imagem}></img>
            <div className="produto-info"> 
                <h2 className="produto-nome">{props.nome}</h2>
                <p className="produto-preco">{props.preco}</p>
                
                {/* Renderização Condicional: mostra a descrição se 'expandido' for true */}
                {expandido && (
                    <div className="produto-descricao">
                        <p>{props.descricao}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

function App() {
    return (
        <div className="container">
            {produtos.map((produto, chave) => (
                // Garante que a descrição é passada como prop
                <CataoProduto
                    key={chave}
                    imagem={produto.imagem}
                    nome={produto.nome}
                    preco={produto.preco}
                    descricao={produto.descricao} 
                />
            ))}
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));