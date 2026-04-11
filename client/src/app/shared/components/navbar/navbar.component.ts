import { Component, inject, InjectionToken } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MFEConfig } from '../../../../config';
import { TitleCasePipe } from '@angular/common';

export const MFE_CONFIG = new InjectionToken<MFEConfig>('MFE_CONFIG');

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, TitleCasePipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly mfeConfig = inject(MFE_CONFIG);
  links: { name: string; path: string }[] = [];

  constructor() {
    for (const mfe in this.mfeConfig.mfes) {
      if (this.mfeConfig.mfes.hasOwnProperty(mfe)) {
        const mfeMetadata = this.mfeConfig.mfes[mfe];
        this.links.push({ name: mfe, path: mfeMetadata.path });
      }
    }
  }
}
