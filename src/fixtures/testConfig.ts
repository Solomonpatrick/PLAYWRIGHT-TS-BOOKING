

export interface TestData {
  rooms: {
    targetRoomType: string;
    availableRoomTypes: string[];
  };
  validation: {
    requiredFieldMessages: string[];
    expectedMinimumValidationCount: number;
  };
  ui: {
    expectedHeadings: {
      roomsSection: RegExp;
      roomDetailPage: (roomType: string) => RegExp;
      bookingConfirmation: RegExp;
    };
    expectedUrls: {
      reservation: RegExp;
      confirmation?: RegExp;
    };
  };
  timeouts: {
    standardWait: number;
    bookingSubmission: number;
    pageNavigation: number;
  };
}


export const testConfig: TestData = {
  rooms: {
    targetRoomType: 'Double',
    availableRoomTypes: ['Single', 'Double', 'Suite']
  },
  validation: {
    requiredFieldMessages: [
      'Firstname should not be blank',
      'Lastname should not be blank', 
      'must not be empty'
    ],
    expectedMinimumValidationCount: 1
  },
  ui: {
    expectedHeadings: {
      roomsSection: /our rooms/i,
      roomDetailPage: (roomType: string) => new RegExp(roomType, 'i'),
      bookingConfirmation: /booking/i
    },
    expectedUrls: {
      reservation: /\/reservation\//
    }
  },
  timeouts: {
    standardWait: 5000,
    bookingSubmission: 15000,
    pageNavigation: 10000
  }
};


export const getTestConfig = (environment: 'dev' | 'staging' | 'prod' = 'dev'): TestData => {
  const baseConfig = { ...testConfig };
  
  switch (environment) {
    case 'staging':
      return {
        ...baseConfig,
        timeouts: {
          ...baseConfig.timeouts,
          bookingSubmission: 20000 // Longer timeout for staging
        }
      };
    case 'prod':
      return {
        ...baseConfig,
        rooms: {
          ...baseConfig.rooms,
          targetRoomType: 'Single' // Different room type for prod testing
        }
      };
    default:
      return baseConfig;
  }
};