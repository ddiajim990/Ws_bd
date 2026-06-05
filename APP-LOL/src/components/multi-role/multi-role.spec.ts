import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultiRole } from './multi-role';

describe('MultiRole', () => {
  let component: MultiRole;
  let fixture: ComponentFixture<MultiRole>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultiRole]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MultiRole);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
