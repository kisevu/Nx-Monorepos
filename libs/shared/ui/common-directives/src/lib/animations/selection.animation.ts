import {
  animate,
  AnimationTriggerMetadata,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export function selectionAnimation(
  triggerName = 'selectionState'
   /*
   - triggerName acts as a default name and therefore,
    we have selectionAnimation() and selectionAnimation('cardSelection')
   */
): AnimationTriggerMetadata {
  return trigger(triggerName, [
    state(
      'deselected',
      style({ backgroundColor: '#455b66', transform: 'scale(1)' })
    ),
    state(
      'selected',
      style({ backgroundColor: '#1976d2', transform: 'scale(1.05)' })
    ),
    transition('deselected <=> selected', animate('180ms ease-in-out')),
  ]);
}
