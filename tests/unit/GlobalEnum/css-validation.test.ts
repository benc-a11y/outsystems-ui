import { GlobalEnum } from '../../mock-global-enum';

describe('GlobalEnum - CSS Validation', () => {
  describe('CSSSelectors', () => {
    it('should have valid CSS selectors', () => {
      expect(GlobalEnum.CSSSelectors.InputFormControl).toBe('input.form-control');
      expect(GlobalEnum.CSSSelectors.IosBounceScroll).toBe('ios .ios-bounce:not(.hide-header-on-scroll) .content');
      expect(GlobalEnum.CSSSelectors.LayoutNativeHeader).toBe('layout-native:not(.hide-header-on-scroll) .header');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.CSSSelectors).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should contain valid CSS selector syntax', () => {
      Object.values(GlobalEnum.CSSSelectors).forEach((selector: any) => {
        expect(typeof selector).toBe('string');
        expect(selector.length).toBeGreaterThan(0);
        expect(selector).not.toMatch(/^\s+|\s+$/);
      });
    });

    it('should have selectors that can be used with querySelector', () => {
      Object.values(GlobalEnum.CSSSelectors).forEach((selector: any) => {
        expect(() => {
          document.querySelector(selector);
        }).not.toThrow();
      });
    });
  });

  describe('CSSVariables', () => {
    it('should have all required CSS variables defined', () => {
      expect(GlobalEnum.CSSVariables.FooterHeight).toBe('--footer-height');
      expect(GlobalEnum.CSSVariables.HeaderContentHeight).toBe('--header-size-content');
      expect(GlobalEnum.CSSVariables.OverlayOpacity).toBe('--overlay-opacity');
      expect(GlobalEnum.CSSVariables.ViewportHeight).toBe('--viewport-height');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.CSSVariables).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should follow CSS variable naming convention (--variable-name)', () => {
      Object.values(GlobalEnum.CSSVariables).forEach(variable => {
        expect(variable).toMatch(/^--[a-z-]+$/);
        expect(variable).toMatch(/^--[a-z][a-z0-9-]*$/);
      });
    });

    it('should not have spaces or invalid characters', () => {
      Object.values(GlobalEnum.CSSVariables).forEach(variable => {
        expect(variable).not.toMatch(/\s/);
        expect(variable).not.toMatch(/[A-Z]/);
        expect(variable).not.toMatch(/[^a-z0-9-]/);
      });
    });
  });

  describe('CssProperties', () => {
    it('should have all required CSS properties defined', () => {
      expect(GlobalEnum.CssProperties.Auto).toBe('auto');
      expect(GlobalEnum.CssProperties.Initial).toBe('initial');
      expect(GlobalEnum.CssProperties.MaxContent).toBe('max-content');
      expect(GlobalEnum.CssProperties.None).toBe('none');
      expect(GlobalEnum.CssProperties.PaddingTop).toBe('padding-top');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.CssProperties).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should contain valid CSS property values', () => {
      Object.values(GlobalEnum.CssProperties).forEach((property: any) => {
        expect(typeof property).toBe('string');
        expect(property.length).toBeGreaterThan(0);
      });
    });
  });

  describe('DataBlocksTag', () => {
    it('should have valid CSS attribute selectors', () => {
      expect(GlobalEnum.DataBlocksTag.DataBlock).toBe('[data-block]');
      expect(GlobalEnum.DataBlocksTag.Input).toBe('[data-input]');
      expect(GlobalEnum.DataBlocksTag.Label).toBe('[data-label]');
      expect(GlobalEnum.DataBlocksTag.TextArea).toBe('[data-textarea]');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.DataBlocksTag).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should follow attribute selector format [attribute]', () => {
      Object.values(GlobalEnum.DataBlocksTag).forEach(selector => {
        expect(selector).toMatch(/^\[data-[a-z-]+\]$/);
      });
    });
  });

  describe('CssClassElements CSS class validation', () => {
    it('should have CSS classes that follow kebab-case convention', () => {
      const kebabCaseClasses = [
        GlobalEnum.CssClassElements.ActiveScreen,
        GlobalEnum.CssClassElements.Container,
        GlobalEnum.CssClassElements.DarkMode,
        GlobalEnum.CssClassElements.HighContrast,
        GlobalEnum.CssClassElements.HeaderHideOnScroll,
        GlobalEnum.CssClassElements.HeaderIsFixed,
        GlobalEnum.CssClassElements.LayoutNative,
        GlobalEnum.CssClassElements.LayoutSide,
        GlobalEnum.CssClassElements.LayoutTop,
        GlobalEnum.CssClassElements.LoginPassword,
        GlobalEnum.CssClassElements.MainContent,
        GlobalEnum.CssClassElements.MenuLinks,
        GlobalEnum.CssClassElements.SkipContent
      ];

      kebabCaseClasses.forEach(className => {
        if (className) {
          expect(className).toMatch(/^[a-z][a-z0-9-]*$/);
        }
      });
    });

    it('should not contain uppercase letters in CSS classes', () => {
      Object.values(GlobalEnum.CssClassElements).forEach(className => {
        expect(className).not.toMatch(/[A-Z]/);
      });
    });

    it('should not start or end with hyphens', () => {
      Object.values(GlobalEnum.CssClassElements).forEach(className => {
        expect(className).not.toMatch(/^-|-$/);
      });
    });
  });
});
