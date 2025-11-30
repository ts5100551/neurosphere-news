import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function POST() {
  try {
    // Run the crawler script
    await execAsync('npm run crawl');

    return NextResponse.json({
      success: true,
      message: 'News crawler executed successfully',
    });
  } catch (error) {
    console.error('Error running crawler:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to run crawler' },
      { status: 500 }
    );
  }
}
