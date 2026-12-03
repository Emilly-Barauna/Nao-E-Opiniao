import { useEffect } from 'react'
import fotoMercado from '../assets/racismo-mercado.png'
import estilos from '../css/Racismo.module.css'

function PaginaRacismo({ tema }) {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const secao = document.getElementById(id)

    if (secao) {
      secao.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])

  return (
    <main className={estilos.pagina}>
      <div className={estilos.conteudo}>

        <header className={estilos.apresentacao}>
          <h1>{tema.titulo}</h1>
          <p>{tema.resumo}</p>
        </header>

        <section className={estilos.abertura}>
          <div>
            <h2>{tema.abertura.pergunta}</h2>
            <p>{tema.abertura.cena}</p>
            <p>{tema.abertura.contexto}</p>
          </div>

          <img
            className={estilos.foto}
            src={tema.abertura.imagem ?? fotoMercado}
alt={
  tema.abertura.imagemAlt ??
  'Jovem negro olha por cima do ombro em um corredor de mercado, com um segurança desfocado ao fundo.'
}
          />
        </section>

        <section className={estilos.secao} id="manifestacoes">
          <h2>{tema.tituloManifestacoes ?? 'Onde o racismo aparece'}</h2>
          <p>{tema.explicacao}</p>

          <ul className={estilos.exemplos}>
            {tema.manifestacoes.map(({ titulo, texto }) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={estilos.secao} id="dados">
          <h2>O que os dados mostram</h2>

          <div className={estilos.painelRenda}>
            <h3>{tema.renda.titulo}</h3>

            <dl className={estilos.valores}>
              {tema.renda.valores.map(({ grupo, valor }) => (
                <div key={grupo}>
                  <dt>{grupo}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>

            <a className={estilos.fonte} href={tema.renda.fonte.link}>
              {tema.renda.fonte.nome}
            </a>
          </div>

          <ul className={estilos.outrosIndicadores}>
            {[tema.dado, tema.impacto].map(({ numero, descricao, fonte }) => (
              <li key={numero}>
                <strong>{numero}</strong>
                <p>{descricao}</p>
                <a className={estilos.fonte} href={fonte.link}>{fonte.nome}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className={estilos.secao} id="direitos">
          <h2>Quais são seus direitos?</h2>
          <p>{tema.direitos.resumo}</p>

          <dl className={estilos.direitos}>
            {tema.direitos.itens.map(({ titulo, texto }) => (
              <div key={titulo}>
                <dt>{titulo}</dt>
                <dd>{texto}</dd>
              </div>
            ))}
          </dl>

          <ul className={estilos.links}>
            {tema.direitos.fontes.map(({ nome, link }) => (
              <li key={link}><a href={link}>{nome}</a></li>
            ))}
          </ul>
        </section>

        <section className={estilos.secao} id="ajuda">
          <h2>Onde buscar ajuda</h2>
          <p>
  {tema.textoAjuda ?? 'Saiba a quem recorrer se você sofreu ou presenciou racismo.'}
</p>

          <ul className={estilos.canais}>
            {tema.canais.map(({ titulo, texto, telefone }) => (
              <li key={titulo}>
                <h3>
                  {telefone && (
                    <><a href={`tel:${telefone}`}>{telefone}</a> · </>
                  )}
                  {titulo}
                </h3>
                <p>{texto}</p>
              </li>
            ))}
          </ul>

          <div className={estilos.orientacoes}>
            <h3>Como registrar o que aconteceu</h3>
            <ul>
              {tema.orientacoes.map((texto) => (
                <li key={texto}>{texto}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={estilos.secao}>
  <h2>Histórias que os dados não mostram</h2>

  <ul className={estilos.historias}>
    {tema.historias.map(({ titulo, texto, fonte, link, imagem, imagemAlt }) => (
      <li className={estilos.cardHistoria} key={link}>
        <figure className={estilos.capaHistoria}>
  <img src={imagem} alt={imagemAlt} loading="lazy" />
  <figcaption>Imagem ilustrativa</figcaption>
</figure>
        <p className={estilos.publicacaoHistoria}>{fonte}</p>

        <h3>{titulo}</h3>
        <p>{texto}</p>

        <a
          className={estilos.lerHistoria}
          href={link}
          aria-label={`Ler a história ${titulo}`}
        >
          Ler a história <span aria-hidden="true">→</span>
        </a>
      </li>
    ))}
  </ul>
</section>

        <section className={estilos.secao} id="fontes">
          <h2>Fontes e leitura</h2>

          <ul className={estilos.links}>
            {tema.fontes.map(({ nome, link }) => (
              <li key={link}><a href={link}>{nome}</a></li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}

export default PaginaRacismo