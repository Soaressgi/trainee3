import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioComponent } from './formulario';
import { ReactiveFormsModule } from '@angular/forms';

describe('FormularioComponent', () => {
  let component: FormularioComponent;
  let fixture: ComponentFixture<FormularioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioComponent, ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve adicionar um novo controle dinâmico no FormRecord de redes sociais', () => {
    expect(Object.keys(component.redesSociais.controls).length).toBe(0);
    component.adicionarRedeSocial('github');
    expect(component.redesSociais.contains('github')).toBe(true);
    expect(Object.keys(component.redesSociais.controls).length).toBe(1);
  });
});