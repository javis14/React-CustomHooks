import { useEffect } from "react"
import { useFetch } from "../hooks/useFetch"

export const FetchApp = () => {
    const url = 'https://jsonplaceholder.typicode.com/users'

    const { data, isLoading, error, fetchData } = useFetch()

    useEffect(() => {
        fetchData(url, 'GET')
    }, [url])

    return (
        <>
            <h3>User list</h3>
            {
                isLoading
                    ? <h4>Cargando...</h4>
                    : error
                        ? <h4>Ha ocurrido un error: {error}</h4>
                        : <table className="table">
                            <thead>
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Website</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map(element => {
                                    return (<tr key={element.id}>
                                        <th scope="row">{element.id}</th>
                                        <td>{element.name}</td>
                                        <td>{element.email}</td>
                                        <td>{element.website}</td>
                                    </tr>)
                                })}
                            </tbody>
                        </table>
            }
        </>
    )
}
