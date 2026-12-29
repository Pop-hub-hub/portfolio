import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppComponent] }).compileComponents();
  });
  it('creates the redesigned portfolio', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.title).toContain('Abdalrhman Mostafa');
  });
  it('renders the hero and every primary section', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Building software');
    ['home', 'work', 'experience', 'skills', 'contact'].forEach(id => expect(page.querySelector('#' + id)).toBeTruthy());
  });
  it('exposes a current CV link and professional contact links', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('a[href="/CV_Abdalrhman_Mostafa_FullStack.pdf"]')).toBeTruthy();
    expect(page.querySelector('a[href="mailto:bdhm28191@gmail.com"]')).toBeTruthy();
    expect(page.querySelector('a[href="https://wa.me/201080631972"]')).toBeTruthy();
  });
});
