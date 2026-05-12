import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermissionDenied } from './permission-denied';

describe('PermissionDeninedComponent', () => {
    let component: PermissionDenied;
    let fixture: ComponentFixture<PermissionDenied>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
          imports: [PermissionDenied]
        })
        .compileComponents();

        fixture = TestBed.createComponent(PermissionDenied);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
