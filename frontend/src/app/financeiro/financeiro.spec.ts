import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Financeiro } from './financeiro';

describe('Financeiro', () => {
  let component: Financeiro;
  let fixture: ComponentFixture<Financeiro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Financeiro],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Financeiro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
