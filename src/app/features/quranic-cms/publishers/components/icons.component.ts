// icons.component.ts
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      @switch (name()) {
        @case ('email') {
          <path
            d="M16.6667 3.33325H3.33341C2.41294 3.33325 1.66675 4.07944 1.66675 4.99992V14.9999C1.66675 15.9204 2.41294 16.6666 3.33341 16.6666H16.6667C17.5872 16.6666 18.3334 15.9204 18.3334 14.9999V4.99992C18.3334 4.07944 17.5872 3.33325 16.6667 3.33325Z"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M18.3334 5.83325L10.8584 10.5833C10.6011 10.7444 10.3037 10.8299 10.0001 10.8299C9.69648 10.8299 9.39902 10.7444 9.14175 10.5833L1.66675 5.83325"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('user') {
          <path
            d="M16.6667 17.5V15.8333C16.6667 14.9493 16.3155 14.1014 15.6904 13.4763C15.0653 12.8512 14.2174 12.5 13.3334 12.5H6.66675C5.78269 12.5 4.93485 12.8512 4.30973 13.4763C3.68461 14.1014 3.33341 14.9493 3.33341 15.8333V17.5"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M10.0001 9.16667C11.8410 9.16667 13.3334 7.67428 13.3334 5.83333C13.3334 3.99238 11.8410 2.5 10.0001 2.5C8.15913 2.5 6.66675 3.99238 6.66675 5.83333C6.66675 7.67428 8.15913 9.16667 10.0001 9.16667Z"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('globe') {
          <path
            d="M10.0001 1.66675C10.0001 1.66675 6.66675 5.83341 6.66675 10.0001C6.66675 14.1667 10.0001 18.3334 10.0001 18.3334"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M10 1.66675C10 1.66675 13.3333 5.83341 13.3333 10.0001C13.3333 14.1667 10 18.3334 10 18.3334"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M1.66675 10H18.3334"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle
            cx="10"
            cy="10"
            r="8.33333"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('calendar') {
          <path
            d="M5.33325 1.33325V3.99992"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M10.6667 1.33325V3.99992"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M12.6667 2.66675H3.33333C2.59695 2.66675 2 3.2637 2 4.00008V13.3334C2 14.0698 2.59695 14.6667 3.33333 14.6667H12.6667C13.403 14.6667 14 14.0698 14 13.3334V4.00008C14 3.2637 13.403 2.66675 12.6667 2.66675Z"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M2 6.66675H14"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('building') {
          <path
            d="M5 18.3334V3.33341C5 2.89139 5.17559 2.46746 5.48816 2.1549C5.80072 1.84234 6.22464 1.66675 6.66667 1.66675H13.3333C13.7754 1.66675 14.1993 1.84234 14.5118 2.1549C14.8244 2.46746 15 2.89139 15 3.33341V18.3334H5Z"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M5.00008 10H3.33341C2.89139 10 2.46746 10.1756 2.1549 10.4882C1.84234 10.8007 1.66675 11.2246 1.66675 11.6667V16.6667C1.66675 17.1087 1.84234 17.5326 2.1549 17.8452C2.46746 18.1577 2.89139 18.3333 3.33341 18.3333H5.00008"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M15 7.5H16.6667C17.1087 7.5 17.5326 7.6756 17.8452 7.98816C18.1577 8.30072 18.3333 8.72464 18.3333 9.16667V16.6667C18.3333 17.1087 18.1577 17.5326 17.8452 17.8452C17.5326 18.1577 17.1087 18.3333 16.6667 18.3333H15"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8.33325 5H11.6666"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8.33325 8.33325H11.6666"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8.33325 11.6667H11.6666"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8.33325 15H11.6666"
            [attr.stroke]="color()"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('location') {
          <path
            d="M13.3334 6.66659C13.3334 9.99525 9.64075 13.4619 8.40075 14.5326C8.28523 14.6194 8.14461 14.6664 8.00008 14.6664C7.85555 14.6664 7.71493 14.6194 7.59941 14.5326C6.35941 13.4619 2.66675 9.99525 2.66675 6.66659C2.66675 5.2521 3.22865 3.89554 4.22885 2.89535C5.22904 1.89516 6.58559 1.33325 8.00008 1.33325C9.41457 1.33325 10.7711 1.89516 11.7713 2.89535C12.7715 3.89554 13.3334 5.2521 13.3334 6.66659Z"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8 8.66675C9.10457 8.66675 10 7.77132 10 6.66675C10 5.56218 9.10457 4.66675 8 4.66675C6.89543 4.66675 6 5.56218 6 6.66675C6 7.77132 6.89543 8.66675 8 8.66675Z"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('external-link') {
          <path
            d="M7.5 1.5H10.5V4.5"
            stroke="#155DFC"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M5 7L10.5 1.5"
            [attr.stroke]="color()"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M9 6.5V9.5C9 9.76522 8.89464 10.0196 8.70711 10.2071C8.51957 10.3946 8.26522 10.5 8 10.5H2.5C2.23478 10.5 1.98043 10.3946 1.79289 10.2071C1.60536 10.0196 1.5 9.76522 1.5 9.5V4C1.5 3.73478 1.60536 3.48043 1.79289 3.29289C1.98043 3.10536 2.23478 3 2.5 3H5.5"
            [attr.stroke]="color()"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('website') {
          <path
            d="M7.99992 14.6666C11.6818 14.6666 14.6666 11.6818 14.6666 7.99992C14.6666 4.31802 11.6818 1.33325 7.99992 1.33325C4.31802 1.33325 1.33325 4.31802 1.33325 7.99992C1.33325 11.6818 4.31802 14.6666 7.99992 14.6666Z"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M7.99992 1.33325C6.28807 3.13069 5.33325 5.51775 5.33325 7.99992C5.33325 10.4821 6.28807 12.8691 7.99992 14.6666C9.71176 12.8691 10.6666 10.4821 10.6666 7.99992C10.6666 5.51775 9.71176 3.13069 7.99992 1.33325Z"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M1.33325 8H14.6666"
            [attr.stroke]="color()"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('arrow-right') {
          <path
            d="M3.33325 7.99988H12.6666"
            stroke="white"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8 3.33337L12.6667 8.00004L8 12.6667"
            stroke="white"
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
      }
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
      }
    `,
  ],
})
export default class IconComponent {
  name = input.required<
    | 'email'
    | 'user'
    | 'globe'
    | 'calendar'
    | 'building'
    | 'location'
    | 'external-link'
    | 'website'
    | 'arrow-right'
  >();
  size = input<number>(20);
  color = input<string>('#0A0A0A');
}
