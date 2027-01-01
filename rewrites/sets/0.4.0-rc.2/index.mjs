// The attachment store still syncs parents up to /, including /data/data.
// Token moved out of dsh-client-connection. Keep its native per-launch URL.
import { rewrites as previous } from '../0.2.2-rc.2/index.mjs'

export const rewrites = previous.filter(rewrite => rewrite.id === 'att-durability')
