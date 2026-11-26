import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClaraModal } from './clara-modal';

describe('ClaraModal', () => {
  let component: ClaraModal;
  let fixture: ComponentFixture<ClaraModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaraModal],
    }).compileComponents();

    fixture = TestBed.createComponent(ClaraModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
