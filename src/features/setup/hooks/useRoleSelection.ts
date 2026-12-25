import { useCallback, useState } from 'react';

import type { SetupRole } from '../types';

export function useRoleSelection(
  initialRole: SetupRole | null | undefined,
  onContinue: (role: SetupRole) => void,
) {
  const [role, setRole] = useState<SetupRole>(initialRole ?? 'owner');
  const selectRole = useCallback((nextRole: SetupRole) => setRole(nextRole), []);
  const continueToLocation = useCallback(() => onContinue(role), [onContinue, role]);

  return { role, selectRole, continueToLocation };
}
