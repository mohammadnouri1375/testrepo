export const StepMapperToState = {
  normalUser: {
    0: 'PENDING_IDENTITY',
    1: 'PENDING_BIRTH',
    2: 'PENDING_RESIDENCE',
    3: 'PENDING_DOCUMENTS',
    //  4: 'COMPLETED',
    //  4: 'PENDING_APPROVAL',
    //  4: 'APPROVED',
    //  4: 'REJECTED',
    //  4: 'WAITING_FOR_PAYMENT',
  },

  club: {
    0: 'PENDING_IDENTITY',
    1: 'PENDING_ESTABLISHMENT',
    2: 'PENDING_ACTIVITY',
    3: 'PENDING_DOCUMENTS',
    //   4: 'COMPLETED',
    //   4: 'PENDING_APPROVAL',
    //   4: 'APPROVED',
    //  4: 'REJECTED',
    //  4: 'WAITING_FOR_PAYMENT',
  },
};

export const stateMapperToStep = {
  normalUser: {
    PENDING_IDENTITY: 0,
    PENDING_BIRTH: 1,
    PENDING_RESIDENCE: 2,
    PENDING_DOCUMENTS: 3,
    COMPLETED: 5,
    PENDING_APPROVAL: 4,
    APPROVED: 5,
    REJECTED: 4,
    WAITING_FOR_PAYMENT: 5,
  },

  club: {
    PENDING_IDENTITY: 0,
    PENDING_ESTABLISHMENT: 1,
    PENDING_ACTIVITY: 2,
    PENDING_DOCUMENTS: 3,
    COMPLETED: 5,
    PENDING_APPROVAL: 4,
    APPROVED: 5,
    REJECTED: 4,
    WAITING_FOR_PAYMENT: 5,
  },
};
