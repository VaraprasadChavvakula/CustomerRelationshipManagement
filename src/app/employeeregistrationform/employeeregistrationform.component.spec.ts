import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeregistrationformComponent } from './employeeregistrationform.component';

describe('EmployeeregistrationformComponent', () => {
  let component: EmployeeregistrationformComponent;
  let fixture: ComponentFixture<EmployeeregistrationformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeregistrationformComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeregistrationformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
