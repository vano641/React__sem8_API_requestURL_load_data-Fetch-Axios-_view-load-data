import React, {Component} from "react";

class PublicGists extends Component {
    //создаем компонент с помощью классов
    state = {
        publicGists: [],
    };

    componentDidMount() {
        // запрос для получения списка публичных gists через fetch
        fetch("https://api.github.com/gists/public")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Ошибка при получении данных");
                }
                return response.json();
            })
            .then(data => {
                //обновляем состояние компонента из данных из ответа
                this.setState({ publicGists: data});
            })
            .catch(error => {
                console.error("Ошибка при получении данных:", error);
            });
    }

    render() {
        const { publicGists } = this.state;

        return (
            <div>
                <h1>Список публичных Gists на Github</h1>
                <ul>
                    {publicGists.map(gist => (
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
export default PublicGists;