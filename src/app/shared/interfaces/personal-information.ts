export interface PersonalInformationResponse {
    items: PersonalInformation[]
}

export interface PersonalInformation {
    title: string,
    subtitle: string,
    description: string[],
    url?: string
}