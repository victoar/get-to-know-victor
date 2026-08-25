export interface HobbiesResponse {
    items: Hobby[];
}

export interface Hobby {
    title: string,
    description: string,
    imgList: string[]
}