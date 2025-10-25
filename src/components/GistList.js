import React, {Component} from "react";
// npm install axios
import axios from "axios"; 
// Axios — JavaScript-библиотека для выполнения HTTP-запросов из браузера или среды выполнения Node.js. Предоставляет простой интерфейс для взаимодействия с веб-серверами и API, упрощает отправку и получение данных через HTTP


// КОМПОНЕНТ ДЛЯ ПОЛУЧЕНИ И ВЫВОДА ДАННЫХ 1
class GistList extends Component {
    //создаем компонент с помощью классов
    state = {
        gists: [],
    };

    componentDidMount() {
        //запрос для получения списка gists
        axios.get("https://api.github.com/gists")
        .then(response => {
            // обновляем состояние компонента с данными из ответа
            this.setState({ gists: response.data });
        })
        .catch(error => {
            console.log("Ошибка при получении данных", error);
        }); 
    }

    render() {
        const { gists } = this.state;

        return (
            <div>
                <h1>Список Gists на Github</h1>
                <ul>
                    {gists.map(gist => (
                        <li key={gist.id}>
                            {/* внутри ссылки (формируются gist.html_url)*/}
                            {/* target="_blank" ссылки открываются в новой вкладке */}
                            <a href={gist.html_url} target="_blank" rel="noopener noreferrer">
                                {/* у каких то ссылок есть описание, у каких-то нет */}
                                {gist.description || "Без описания"}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
}

export default GistList;