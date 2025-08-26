import { GlobalEnum } from '../../mock-global-enum';

describe('GlobalEnum - Device Detection', () => {
  describe('Browser', () => {
    it('should have all major browsers defined', () => {
      expect(GlobalEnum.Browser.chrome).toBe('chrome');
      expect(GlobalEnum.Browser.firefox).toBe('firefox');
      expect(GlobalEnum.Browser.safari).toBe('safari');
      expect(GlobalEnum.Browser.edge).toBe('edge');
      expect(GlobalEnum.Browser.ie).toBe('ie');
      expect(GlobalEnum.Browser.opera).toBe('opera');
    });

    it('should have mobile browsers defined', () => {
      expect(GlobalEnum.Browser.samsung).toBe('samsung');
      expect(GlobalEnum.Browser.uc).toBe('uc');
      expect(GlobalEnum.Browser.miui).toBe('miui');
      expect(GlobalEnum.Browser.kindle).toBe('kindle');
      expect(GlobalEnum.Browser.yandex).toBe('yandex');
    });

    it('should have unknown browser fallback', () => {
      expect(GlobalEnum.Browser.unknown).toBe('unknown');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.Browser).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should have comprehensive browser coverage', () => {
      const browserValues = Object.values(GlobalEnum.Browser);
      expect(browserValues).toContain('chrome');
      expect(browserValues).toContain('firefox');
      expect(browserValues).toContain('safari');
      expect(browserValues).toContain('edge');
      expect(browserValues).toContain('unknown');
      expect(browserValues.length).toBeGreaterThanOrEqual(10);
    });

    it('should use lowercase naming convention', () => {
      Object.values(GlobalEnum.Browser).forEach(browser => {
        expect(browser).toMatch(/^[a-z]+$/);
      });
    });
  });

  describe('DeviceType', () => {
    it('should have all device types defined', () => {
      expect(GlobalEnum.DeviceType.desktop).toBe('desktop');
      expect(GlobalEnum.DeviceType.phone).toBe('phone');
      expect(GlobalEnum.DeviceType.tablet).toBe('tablet');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.DeviceType).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should cover all major device categories', () => {
      const deviceTypes = Object.values(GlobalEnum.DeviceType);
      expect(deviceTypes).toContain('desktop');
      expect(deviceTypes).toContain('phone');
      expect(deviceTypes).toContain('tablet');
      expect(deviceTypes.length).toBe(3);
    });

    it('should use lowercase naming convention', () => {
      Object.values(GlobalEnum.DeviceType).forEach(deviceType => {
        expect(deviceType).toMatch(/^[a-z]+$/);
      });
    });
  });

  describe('DeviceOrientation', () => {
    it('should have all orientations defined', () => {
      expect(GlobalEnum.DeviceOrientation.landscape).toBe('landscape');
      expect(GlobalEnum.DeviceOrientation.portrait).toBe('portrait');
      expect(GlobalEnum.DeviceOrientation.unknown).toBe('unknown');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.DeviceOrientation).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should cover all possible orientations', () => {
      const orientations = Object.values(GlobalEnum.DeviceOrientation);
      expect(orientations).toContain('landscape');
      expect(orientations).toContain('portrait');
      expect(orientations).toContain('unknown');
      expect(orientations.length).toBe(3);
    });

    it('should use lowercase naming convention', () => {
      Object.values(GlobalEnum.DeviceOrientation).forEach(orientation => {
        expect(orientation).toMatch(/^[a-z]+$/);
      });
    });
  });

  describe('MobileOS', () => {
    it('should have all major mobile operating systems defined', () => {
      expect(GlobalEnum.MobileOS.Android).toBe('android');
      expect(GlobalEnum.MobileOS.IOS).toBe('ios');
      expect(GlobalEnum.MobileOS.Windows).toBe('windows');
      expect(GlobalEnum.MobileOS.MacOS).toBe('osx');
      expect(GlobalEnum.MobileOS.Unknown).toBe('unknown');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.MobileOS).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should cover all major mobile platforms', () => {
      const mobileOS = Object.values(GlobalEnum.MobileOS);
      expect(mobileOS).toContain('android');
      expect(mobileOS).toContain('ios');
      expect(mobileOS).toContain('windows');
      expect(mobileOS).toContain('unknown');
      expect(mobileOS.length).toBeGreaterThanOrEqual(4);
    });

    it('should use lowercase naming convention', () => {
      Object.values(GlobalEnum.MobileOS).forEach(os => {
        expect(os).toMatch(/^[a-z]+$/);
      });
    });
  });

  describe('NotchClasses', () => {
    it('should have device-specific notch classes defined', () => {
      expect(GlobalEnum.NotchClasses.IPhoneX).toBe('iphonex');
    });

    it('should not have undefined values', () => {
      Object.values(GlobalEnum.NotchClasses).forEach(value => {
        expect(value).toBeDefined();
        expect(value).not.toBe('');
      });
    });

    it('should use lowercase naming convention', () => {
      Object.values(GlobalEnum.NotchClasses).forEach(notchClass => {
        expect(notchClass).toMatch(/^[a-z0-9]+$/);
      });
    });
  });

  describe('Device detection completeness', () => {
    it('should have comprehensive browser detection', () => {
      const browsers = Object.keys(GlobalEnum.Browser);
      expect(browsers.length).toBeGreaterThanOrEqual(10);
      expect(browsers).toContain('chrome');
      expect(browsers).toContain('firefox');
      expect(browsers).toContain('safari');
      expect(browsers).toContain('edge');
      expect(browsers).toContain('unknown');
    });

    it('should have complete device type coverage', () => {
      const deviceTypes = Object.keys(GlobalEnum.DeviceType);
      expect(deviceTypes).toEqual(['desktop', 'phone', 'tablet']);
    });

    it('should have complete orientation coverage', () => {
      const orientations = Object.keys(GlobalEnum.DeviceOrientation);
      expect(orientations).toEqual(['landscape', 'portrait', 'unknown']);
    });

    it('should have major mobile OS coverage', () => {
      const mobileOS = Object.keys(GlobalEnum.MobileOS);
      expect(mobileOS).toContain('Android');
      expect(mobileOS).toContain('IOS');
      expect(mobileOS).toContain('Unknown');
    });
  });
});
