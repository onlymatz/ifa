import "./style.css"
import {games} from "../data/listagames.js"

export default function Card() {
    for (let i = 0; i < 10; i++) {
        console.log(games[i]["id"])
        console.log(games[i]["title"])
        console.log(games[i]["releaseYear"])
    }
        
    return(
        <>
        <h3>Prof, já sei que reprovei, mas gostaria de expressar minha opnião novamente, eu fiz o curso tudo certinho, dentro
dos prazos, só cometi aquele pequeno erro, então gostaria pedir novamente que reconsidere, por obséquio.
<br></br>
Meu login do cisco é este:
<br></br>
email: matheus.marcondes@aluno.ifps.edu.br
<br></br>
senha: @Batman6617
<br></br>
Se quiser checar, eu não acho que seja justo eu dedicar todo aquele tempo no curso e acabar sem nada, e como já disse não acho que seja injusto com quem fez
nas regras, pois é o mesmo curso, fiz dentro de prazo e atingi as notas necessárias
</h3>
        </>
    )
}