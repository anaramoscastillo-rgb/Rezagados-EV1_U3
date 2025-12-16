import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstablecimientoCrієar } from './establecimiento-crear';

describe('EstablecimientoCrієar', () => {
  let component: EstablecimientoCrієar;
  let fixture: ComponentFixture<EstablecimientoCrієar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstablecimientoCrієar]
    }).compileComponents();

    fixture = TestBed.createComponent(EstablecimientoCrієar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
