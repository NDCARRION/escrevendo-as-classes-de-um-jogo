class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    
    this.tipo = String(tipo).toLowerCase();
  }

    atacar() {
    const ataque = this._descricaoAtaque();
    const mensagem = `o ${this.tipo} atacou usando ${ataque}`;
    console.log(mensagem);
    return mensagem;
  }

  _descricaoAtaque() {
    
    switch (this.tipo) {
      case 'mago':
        return 'magia';
      case 'guerreiro':
        return 'espada';
      case 'monge':
        return 'artes marciais';
      case 'ninja':
        return 'shuriken';
      default:
        
        return 'um ataque qualquer';
    }
  }
}

const args = process.argv.slice(2);

if (args.length >= 3) {
  const [nome, idadeStr, tipo] = args;
  const idade = parseInt(idadeStr, 10) || 0;
  const heroi = new Heroi(nome, idade, tipo);
  heroi.atacar();
} else {
  
  const listaDeHerois = [
    new Heroi('Gandor', 120, 'mago'),
    new Heroi('Brutus', 32, 'guerreiro'),
    new Heroi('Li', 28, 'monge'),
    new Heroi('Kuro', 22, 'ninja'),
  ];

  for (let i = 0; i < listaDeHerois.length; i++) {
    
    const h = listaDeHerois[i];
    console.log(`${h.nome} (${h.idade} anos):`);
    h.atacar();
    console.log(''); // 
  }
}
