import {IncomingMessage, request, ServerResponse} from 'http'

import { serviceListEpisodes } from '../services/list-episodes-service'
import { serviceFilterEpisodes } from '../services/filter-episodes-services'


export const getListEpisodes = async (request : IncomingMessage, res : ServerResponse) => {

    const content = await serviceListEpisodes()

    res.writeHead(200, {'Content-Type': "aplication/json"})
    res.end(JSON.stringify(content))

}
    export const getFilterEpisodes = async (
        req: IncomingMessage,
        res: ServerResponse
    ) => {

        const queryString = req.url?.split("?p=")[1] || ''
        const content = await serviceFilterEpisodes('flow')

        res.writeHead(200, { 'Content-Type': "aplication/json"})
        res.end(JSON.stringify(content))
}



