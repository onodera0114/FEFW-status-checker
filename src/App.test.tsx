import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('MUIのボタンが表示される', () => {
    render(<App />);
    expect(
      screen.getByRole('button', { name: '動作確認ボタン' }),
    ).toBeInTheDocument();
  });

  it('ユーザー操作で要素を扱える', async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole('button', { name: '動作確認ボタン' });
    await user.click(button);
    expect(button).toBeEnabled();
  });
});
