import { Routes } from '@angular/router';
import { Contact } from '../components/contact/contact';
import { Home } from '../components/home/home';
import { CharacterDetail } from '../components/character-detail/character-detail';
import { MultiRole } from '../components/multi-role/multi-role';
import { Tanques } from '../components/tanques/tanques';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'contact', component: Contact},
    {path: 'character/:id', component: CharacterDetail},
    {path: 'multi-role', component: MultiRole},
    {path: 'tanques', component: Tanques}
];