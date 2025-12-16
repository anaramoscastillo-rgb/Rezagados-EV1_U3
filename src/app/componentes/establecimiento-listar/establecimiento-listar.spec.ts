import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstablecimientoListar } from './establecimiento-listar';

describe('EstablecimientoListar', () => {
  let component: EstablecimientoListar;
  let fixture: ComponentFixture<EstablecimientoListar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstablecimientoListar]
    }).compileComponents();

    fixture = TestBed.createComponent(EstablecimientoListar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
