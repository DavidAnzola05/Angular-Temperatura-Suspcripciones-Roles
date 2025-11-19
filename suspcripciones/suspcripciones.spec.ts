import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Suspcripciones } from './suspcripciones';

describe('Suspcripciones', () => {
  let component: Suspcripciones;
  let fixture: ComponentFixture<Suspcripciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Suspcripciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Suspcripciones);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
