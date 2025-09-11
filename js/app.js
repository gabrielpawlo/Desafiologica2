let jogosAlugados = 1;

function mensagemJogoAlugado(){
    console.log(`Total de jogos alugados: ${jogosAlugados}`);
}

function alterarStatus(id){
	let botaoClicado = document.getElementById(`game-${id}`);
    let imagem = botaoClicado.querySelector('.dashboard__item__img');
    let botao = botaoClicado.querySelector('.dashboard__item__button');

    if(imagem.classList.contains('dashboard__item__img--rented')){
        if(confirm('Deseja devolver o jogo?')){
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
            jogosAlugados--;
        }
    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.textContent = 'Devolver';
        botao.classList.add('dashboard__item__button--return');
        jogosAlugados++;
    }
    mensagemJogoAlugado();
}