import fs from 'fs'
import path from 'path'
import type { PodcastModel, PodcastModel as PodcastType } from './models/podcast-model'

interface Podcast {
    podcastName: string
    episode: string
    videoId: string
    categories: string[]
}

const pathData = path.join(__dirname, "../repositories/podcasts.json")

export const repoPodcast = async (podcastName?: string): Promise<PodcastType[]> =>{
    const rawData = fs.readFileSync(pathData, "utf-8")
    let jsonFile = JSON.parse(rawData)

    if(podcastName) {
        jsonFile = jsonFile.filter((podcast: PodcastModel) => podcast.podcastName === podcastName)
    }


    

    return jsonFile
    
}