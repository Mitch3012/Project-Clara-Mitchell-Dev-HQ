import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrbitialNav } from './orbitial-nav';

describe('OrbitialNav', () => {
  let component: OrbitialNav;
  let fixture: ComponentFixture<OrbitialNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrbitialNav],
    }).compileComponents();

    fixture = TestBed.createComponent(OrbitialNav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
