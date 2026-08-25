import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {PersonalInformation, PersonalInformationResponse} from '../shared/interfaces/personal-information';
import {HobbiesResponse, Hobby} from '../shared/interfaces/hobbies';
import { HomeInformation } from '../shared/interfaces/home-information';

@Injectable({
  providedIn: 'root',
})
export class DataControllerService {
  readonly #http = inject(HttpClient);

  GENERAL_PATH: string = 'assets/data/';

  getHomePageData(): Observable<HomeInformation> {
    return this.#http.get<HomeInformation>(this.GENERAL_PATH + 'home.json');
  }

  getEducationData(): Observable<PersonalInformation[]> {
    return this.#http
      .get<PersonalInformationResponse>(this.GENERAL_PATH + 'education.json')
      .pipe(map((data) => data.items));
  }

  getExperienceData(): Observable<PersonalInformation[]> {
    return this.#http
      .get<PersonalInformationResponse>(this.GENERAL_PATH + 'experience.json')
      .pipe(map((data) => data.items));
  }

  getProjectsData(): Observable<PersonalInformation[]> {
    return this.#http
      .get<PersonalInformationResponse>(this.GENERAL_PATH + 'projects.json')
      .pipe(map((data) => data.items));
  }

  getHobbiesData(): Observable<Hobby[]> {
    return this.#http.get<HobbiesResponse>(this.GENERAL_PATH + 'hobbies.json').pipe(map((data) => data.items));
  }
}
